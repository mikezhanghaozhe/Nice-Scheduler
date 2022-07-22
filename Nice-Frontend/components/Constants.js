/**
 * dnd context
 */
 export const DRAGTYPE_QUEUECELLDRAGGABLE = 'DRAGTYPE_QUEUECELLDRAGGABLE';
 export const DRAGTYPE_CHARTCELLDRAGGABLE = 'DRAGTYPE_CHARTCELLDRAGGABLE';
 export const DRAGTYPE_SELECTIONCELLDRAGGABLE = 'DRAGTYPE_SELECTIONCELLDRAGGABLE';
 export const DROPTYPE_QUEUETABLEDROPPABLE = 'DROPTYPE_QUEUETABLEDROPPABLE';
 export const DROPTYPE_CHARTTABLEDROPPABLE = 'DROPTYPE_CHARTTABLEDROPPABLE';
 export const DROPTYPE_QUEUETRASHDROPPABLE = 'DROPTYPE_QUEUETRASHDROPPABLE';
 
 /**
  * QueueTableDroppable
  */
 export const QueueTableDroppable_DROPRESULT_SUCCESS = 'drop successful on QueueTableDroppable';
 export const QueueTableDroppable_DROPRESULT_FAIL = 'drop fail - course previously taken';
 
  /**
   * ChartSemesterTableDroppable
   */
  export const ChartSemesterTableDroppable_NUM_COURSES_PER_SEMESTER = 7;
  export const ChartSemesterTableDroppable_DROPRESULT_SUCESS = 'drop successful on ChartSemesterTableDroppable';
  export const ChartSemesterTableDroppable_DROPRESULT_FAIL_PREV_TAKEN = 'drop fail - course previously taken';
  export const ChartSemesterTableDroppable_DROPRESULT_FAIL_FULLY_OCCUPIED = 'drop fail - area fully occupied';
 
 /**
  * SelectionCellProducer
  */
 
  import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
  import { styled } from '@mui/material/styles';
 
  export const LightTooltip = styled(({ className, ...props }) => (
     <Tooltip {...props} classes={{ popper: className }} />
   ))(({ theme }) => ({
     [`& .${tooltipClasses.tooltip}`]: {
       color: 'rgba(0, 0, 0, 0.87)',
       boxShadow: theme.shadows[1],
       fontSize: 11,
       maxHeight: 500,
       overflowY: "scroll",
       minWidth: 250,
       borderRadius: "13px",
     },
   }));
 
 /**
  * SelectionCell
  * SelectionQueueCell
  * QueueCell
  * ChartCell
  */
   export const HtmlTooltip = styled(({ className, ...props }) => (
     <Tooltip leaveDelay = {1000} {...props} classes={{ popper: className }} />
   ))(({ theme }) => ({
     [`& .${tooltipClasses.tooltip}`]: {
       backgroundColor: "rgba(150, 150, 150, 0.97)",
       backgroundColor: "#888888",
       color: "#000000",
       minWidth: 500,
       fontSize: theme.typography.pxToRem(12),
       borderRadius: '10px',
     }
   }));
 
   /**
    * ChartCell
    * QueueCell
    * SelectionCell
    * SelectionQueueCell
    * Evaluation
    * dbQuery
    */
   export const REQUESTTYPE_COURSE_COMPLETECRN = 'requestCourseCompleteCrn';
   export const REQUESTTYPE_COURSEEVAL_SCORE_SEMESTER_YEAR = 'requestCourseEvalScoreAtYearSem';
   export const REQUESTTYPE_COURSEEVAL_COMMENTS_SEMESTER_YEAR = 'requestCourseEvalCommentsAtYearSem';
   export const REQUESTTYPE_COURSE_CATALOG_INFO = 'requestCourseCatalogInfo';
   export const REQUESTTYPE_MAJOR_REQUIREMENT_INFO = 'requestMajorRequirementInfo';
   export const REQUESTTYPE_ALLCOURSENAMES = 'requestAllCourseNames';
   export const REQUESTTYPE_ALLDEGREENAMES = 'requestAllDegreeNames';