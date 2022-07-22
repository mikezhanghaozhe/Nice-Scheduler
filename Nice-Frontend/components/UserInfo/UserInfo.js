/**
* retrieved from server, degreePacks: cached degree packs & personalized for individual user
*/
export const degreePacks = [{degreeName: 'Bachelor of Science in Computer Science (BSCS) Degree', colorIdx: 0}, {degreeName: 'Bachelor of Arts (BA) Degree with a Major in Philosophy', colorIdx: 1}];

/**
* retrieved from server, nonDegreePackClass: class that doesn't belong to specific degree. cached & personalized for individual user
*/
export const queueCells = [{cField:"PHIL", cNum: "285", colorIdx: 0}, {cField:"COMP", cNum:"215", colorIdx: 0}, {cField:"BUSI", cNum:"310", colorIdx: 0}]


/**
* retrieved from server, historySemesters: cached & personalized for individual user, 
*/
export const chartTableCourses = [ {
    courses:
            [   {cField: "COMP", cNum: "140", colorIdx: 6},
                {cField: "MATH", cNum: "211", colorIdx: 6}, 
                {cField: "FWIS", cNum: "189", colorIdx: 6}, 
                {cField: "ECON", cNum: "100", colorIdx: 6}, 
                {cField: "PHIL", cNum: "281", colorIdx: 6}
            ], 
    semesterPos: 1,
    yearPos: 1,
    isFuture: false,
},
{
    courses:
            [   {cField: "COMP", cNum: "182", colorIdx: 6},
                {cField: "ELEC", cNum: "220", colorIdx: 6}, 
                {cField: "MATH", cNum: "354", colorIdx: 6}, 
                {cField: "STAT", cNum: "315", colorIdx: 6},
            ], 
    semesterPos: 2,
    yearPos: 1,
    isFuture: false,
},
{
    courses:
            [   {cField: "FOTO", cNum: "210", colorIdx: 6},
                {cField: "MATH", cNum: "212", colorIdx: 6}, 
            ], 
    semesterPos: 3,
    yearPos: 1,
    isFuture: false,
},
{
    courses:
            [   {cField: "BUSI", cNum: "310", colorIdx: 6},
                {cField: "COMP", cNum: "215", colorIdx: 6},
                {cField: "COMP", cNum: "330", colorIdx: 6},
                {cField: "DSCI", cNum: "304", colorIdx: 6},
                {cField: "STAT", cNum: "410", colorIdx: 6},
            ], 
    semesterPos: 1,
    yearPos: 2,
    isFuture: false,
},
{
    courses:
            [   {cField: "BUSI", cNum: "463", colorIdx: 6},
                {cField: "COMP", cNum: "310", colorIdx: 6},
                {cField: "COMP", cNum: "322", colorIdx: 6},
                {cField: "MUSI", cNum: "141", colorIdx: 6},
                {cField: "PHIL", cNum: "285", colorIdx: 6},
            ], 
    semesterPos: 2,
    yearPos: 2,
    isFuture: false,
},
{
    courses:
    [
        {cField: "COMP", cNum: "390", colorIdx: 6},
        {cField: "LING", cNum: "200", colorIdx: 6},
    ], 
    semesterPos: 3,
    yearPos: 2,
    isFuture: false,
},
// {
//     courses:
//     [
//         {cField: 'COMP', cNum: '382', colorIdx: 6},
//         {cField: 'COMP', cNum: '321', colorIdx: 6},
//         {cField: 'PHIL', cNum: '265', colorIdx: 6},
//         {cField: 'PHIL', cNum: '330', colorIdx: 6},
//         {cField: 'PHIL', cNum: '345', colorIdx: 6},
//     ],
//     semesterPos: 1,
//     yearPos: 3,
//     isFuture: true,
// }
]