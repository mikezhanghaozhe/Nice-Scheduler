import nextConnect from 'next-connect';
import middleware from "../../utils/dbConnect";
import * as CONSTANTS from '../../components/Constants';

const handler = nextConnect();

handler.use(middleware);

handler.get(async (req, res) => {
    const requrl = new URL(req.url, `http://${req.headers.host}`).href;
    let params = (new URL(requrl)).searchParams;
    
    switch(params.get('requestType')){
        // crn
        case CONSTANTS.REQUESTTYPE_COURSE_COMPLETECRN:{
            let doc = await req.db.collection('crn_to_name')
            .find({
                cField: params.get('cField'),
                cNum: params.get('cNum'),
            }).toArray();

            // write json result to res
            res.json(doc);
            break;
        }
        // course eval score
        case CONSTANTS.REQUESTTYPE_COURSEEVAL_SCORE_SEMESTER_YEAR:{
            let doc = await req.db.collection('all_course_scores')
            .find({
                cField: params.get('cField'),
                cNum: params.get('cNum'),
            }).toArray();

            // console.log(doc);
            res.json(doc);
            break;
        }
        // course eval comments
        case CONSTANTS.REQUESTTYPE_COURSEEVAL_COMMENTS_SEMESTER_YEAR:{
            let doc = await req.db.collection('all_course_comments')
            .find({
                cField: params.get('cField'),
                cNum: params.get('cNum'),
            }).toArray();

            res.json(doc);
            break;
        }
        // a specific course catalog info
        case CONSTANTS.REQUESTTYPE_COURSE_CATALOG_INFO:{
            let doc = await req.db.collection('catalog_tb')
            .find({
                Field: params.get('cField'),
                Num: params.get('cNum')
            }).toArray();

            res.json(doc);
            break;
        }
        // a specific degree's requirement
        case CONSTANTS.REQUESTTYPE_MAJOR_REQUIREMENT_INFO:{
            let doc = await req.db.collection('major_requirement').find({
                name: params.get('degree_name')
            }).toArray();

            res.json(doc);
            break;
        }
        // all course names
        case CONSTANTS.REQUESTTYPE_ALLCOURSENAMES:{
            let doc = await req.db.collection('allCourseNames').find().toArray();

            res.json(doc);
            break;
        }
        // all degree names
        case CONSTANTS.REQUESTTYPE_ALLDEGREENAMES:{
            let doc = await req.db.collection('allDegreeNames').find().toArray();

            res.json(doc);
            break;
        }
    }
});

export default handler;