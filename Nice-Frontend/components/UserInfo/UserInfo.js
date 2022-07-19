/**
* retrieved from server, queueDegreePacks: cached degree packs & personalized for individual user
*/
export const queueDegreePacks = ['Bachelor of Science in Computer Science (BSCS) Degree'];
// const queueDegreePacks = ["Minor in Statistics"]
// const queueDegreePacks = ["Bachelor of Arts (BA) Degree with a Major in Physics"]
// const queueDegreePacks = ['Bachelor of Science in Electrical Engineering (BSEE) Degree'];
// const queueDegreePacks = ['Minor in Politics, Law and Social Thought']; // No constraint set in JSON
// const queueDegreePacks = ['Minor in Art History']; // possibly use an upperbound of credit hour to limit the number of courses set
// const queueDegreePacks = ['Bachelor of Arts (BA) Degree with a Major in Art History']; 
// Select a minimum of 2 additional courses at the 200-level or above as Electives from two of the following three chronological categories (see below for course lists):
// const queueDegreePacks = ['Minor in Medieval and Early Modern Studies']; // different categories
// const queueDegreePacks = ['Minor in Energy and Water Sustainability']; // Select a total of 3 elective courses (minimum of 9 credit hours) from at least 2 of the following 3 categories:
// export const queueDegreePacks = ["Minor in Earth, Environmental, and Planetary Sciences"] // group A group B


/**
* retrieved from server, nonDegreePackClass: class that doesn't belong to specific degree. cached & personalized for individual user
*/
export const nonDegreePackClass = [{cField:"PHIL", cNum: "285"}, {cField:"COMP", cNum:"215"}, {cField:"BUSI", cNum:"310"}]

/**
* retrieved from server, historySemesters: cached & personalized for individual user, 
*/
export const historySemesters = [ {
    courses:
            [   {cField: "COMP", cNum: "140"},
                {cField: "MATH", cNum: "211"}, 
                {cField: "FWIS", cNum: "189"}, 
                {cField: "ECON", cNum: "100"}, 
                {cField: "PHIL", cNum: "281"}
            ], 
    semesterPos: 1,
    yearPos: 1,
},
// {
//     courses:
//             [   {cField: "COMP", cNum: "182"},
//                 {cField: "ELEC", cNum: "220"}, 
//                 {cField: "MATH", cNum: "354"}, 
//                 {cField: "STAT", cNum: "315"},
//             ], 
//     semesterPos: 2,
//     yearPos: 1,
// },
// {
//     courses:
//             [   {cField: "FOTO", cNum: "210"},
//                 {cField: "MATH", cNum: "212"}, 
//             ], 
//     semesterPos: 3,
//     yearPos: 1,
// },
// {
//     courses:
//             [   {cField: "BUSI", cNum: "310"},
//                 {cField: "COMP", cNum: "215"},
//                 {cField: "COMP", cNum: "330"},
//                 {cField: "DSCI", cNum: "304"},
//                 {cField: "STAT", cNum: "410"},
//             ], 
//     semesterPos: 1,
//     yearPos: 2,
// },
// {
//     courses:
//             [   {cField: "BUSI", cNum: "463"},
//                 {cField: "COMP", cNum: "310"},
//                 {cField: "COMP", cNum: "322"},
//                 {cField: "MUSI", cNum: "141"},
//                 {cField: "PHIL", cNum: "285"},
//             ], 
//     semesterPos: 2,
//     yearPos: 2,
// },
// {
//     courses:
//     [
//         {cField: "COMP", cNum: "390"},
//         {cField: "LING", cNum: "200"},
//     ], 
//     semesterPos: 3,
//     yearPos: 2,
// }
]