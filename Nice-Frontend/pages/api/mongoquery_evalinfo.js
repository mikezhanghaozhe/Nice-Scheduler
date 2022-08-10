import nextConnect from 'next-connect';
import middleware from "../../utils/mongodb_evalinfo";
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

    const cField = params.get('cField');
    const cNum = params.get('cNum');
    const requestType = params.get('requestType');

    switch(requestType){
        // course eval score
        case CONSTANTS.REQUESTTYPE_COURSEEVAL_SCORE_SEMESTER_YEAR:{
            let doc = await req.db.collection('all_course_scores')
            .find({
                cField: cField,
                cNum: cNum,
            }).toArray();

            res.json(doc);
            break;
        }
        // course eval comments
        case CONSTANTS.REQUESTTYPE_COURSEEVAL_COMMENTS_SEMESTER_YEAR:{
            let doc = await req.db.collection('all_course_comments')
            .find({
                cField: cField,
                cNum: cNum,
            }).toArray();

            res.json(doc);
            break;
        }
    }
})

export default handler;