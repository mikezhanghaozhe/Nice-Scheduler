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
    * Evaluation
    */
   export const REQUESTTYPE_COURSEEVAL_SCORE_SEMESTER_YEAR = 'REQUESTTYPE_COURSEEVAL_SCORE_SEMESTER_YEAR';
   export const REQUESTTYPE_COURSEEVAL_COMMENTS_SEMESTER_YEAR = 'REQUESTTYPE_COURSEEVAL_COMMENTS_SEMESTER_YEAR';
   
   /**
    * User info
    */
   export const REQUESTTYPE_USERINFO_GETUSERSETTING = 'REQUESTTYPE_USERINFO_GETUSERSETTING';
   export const REQUESTTYPE_USERINFO_CREATEUSERSETTING = 'REQUESTTYPE_USERINFO_CREATEUSERSETTING';
   export const REQUESTTYPE_USERINFO_UPLOADUSERSETTING = 'REQUESTTYPE_USERINFO_UPLOADUSERSETTING';
   export const REQUESTTYPE_USERINFO_UPDATEQUEUECELL = 'REQUESTTYPE_USERINFO_UPDATEQUEUECELL';
   export const REQUESTTYPE_USERINFO_UPDATEDEGREEPACK = 'REQUESTTYPE_USERINFO_UPDATEDEGREEPACK';