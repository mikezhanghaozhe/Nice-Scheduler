import nextConnect from 'next-connect';
import middleware from "../../utils/mongodb_userinfo";
import * as CONSTANTS from '../../components/Constants';

const handler = nextConnect({
          onError: (err, req, res, next) => {
            console.error(err.stack);
            res.status(500).end("Something broke!");
          },
          onNoMatch: (req, res) => {
            res.status(404).end("Page is not found");
          },
  }).use(middleware)
    .get(async (req, res) => {
            const requrl = new URL(req.url, `http://${req.headers.host}`).href;
            let params = (new URL(requrl)).searchParams;

            const requestType = params.get('requestType');
            const userId = params.get('userId');

            console.log(requestType, userId)
            switch(requestType){
              case CONSTANTS.REQUESTTYPE_USERINFO_GETUSERSETTING:{
                let doc = await req.db.collection('settings')
                  .find({
                    userId: userId
                  }).toArray();

                  res.json(doc);
                  break; 
              }
            }
    })
    .post(async (req, res) => {
            const {requestType, userId} = JSON.parse(req.body);

            switch(requestType){
              case CONSTANTS.REQUESTTYPE_USERINFO_CREATEUSERSETTING:{
                await req.db.collection('settings')
                            .insertOne({
                              userId: userId,
                              major: [],
                              minor: [],
                              queueCells: [],
                              degreePacks: [],
                              courseTaken: [],
                              gradute_year: 4,
                              student_category: "Undergraduate",
                              student_grade: 1,
                              student_semester: 1,
                              transfer_credit: 0,
                              transfer_credit_major: 0,
                              transfer_credit_minor: 0,
                            })
                break;
              }

            }

            res.json({ status: "success" });
    })
    .put(async (req, res) => {
            const {requestType, userId} = JSON.parse(req.body);;

            switch(requestType){
              case CONSTANTS.REQUESTTYPE_USERINFO_UPLOADUSERSETTING:{
                const {major, minor, courseTaken, gradute_year, student_category, student_grade, student_semester, transfer_credit, transfer_credit_major, transfer_credit_minor} = JSON.parse(req.body);

                await req.db.collection('settings')
                            .updateOne({
                              userId: userId,
                            }, {
                              $set: { major: major,
                                      minor: minor,
                                      queueCells: [],
                                      degreePacks: [...major, ...minor],
                                      courseTaken: courseTaken,
                                      gradute_year: gradute_year,
                                      student_category: student_category,
                                      student_grade: student_grade,
                                      student_semester: student_semester,
                                      transfer_credit: transfer_credit,
                                      transfer_credit_major: transfer_credit_major,
                                      transfer_credit_minor: transfer_credit_minor
                                    }
                            })
                break;
              }
              case CONSTANTS.REQUESTTYPE_USERINFO_UPDATEQUEUECELL:{
                const {queueCells} = JSON.parse(req.body);

                await req.db.collection('settings')
                            .updateOne({
                              userId: userId,
                            }, {
                              $set: { queueCells: queueCells }
                            })
                break;
              }
              case CONSTANTS.REQUESTTYPE_USERINFO_UPDATEDEGREEPACK:{
                const {degreePacks} = JSON.parse(req.body);

                await req.db.collection('settings')
                            .updateOne({
                              userId: userId,
                            }, {
                              $set: { degreePacks: degreePacks }
                            })
                break;
              }
            }
            res.end("success");
    })
    .patch(async (req, res) => {
            throw new Error("Throws me around! Error can be caught and handled.");
    });

export default handler;