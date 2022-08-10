export default function processDesc(desc){
  const numMatch = {
      "1": "ONE",
      "2": "TWO",
      "3": "THREE",
      "4": "FOUR",
      "5": "FIVE",
      "6": "SIX",
      "7": "SEVEN",
      "8": "EIGHT",
      "9": "NINE",
  };
    
  let r1 = /^or$/,
      r2 = /^and$/,
      r3 = /^Select [0-9] course[(s)]? from the following:$/,
      r4 = /^Select [0-9] from the following:$/,
      r5 = /^Select [0-9] $/

  switch(true){
      case(r1.test(desc)):
        return 'SELECT ONE';
      case(r2.test(desc)):
        return 'SELECT ALL';
      case (r3.test(desc)):
        return `SELECT ${numMatch[desc.match(/[0-9]/)]}`
      case (r4.test(desc)):
        return `SELECT ${numMatch[desc.match(/[0-9]/)]}`
      case (r5.test(desc)):
        return `SELECT ${numMatch[desc.match(/[0-9]/)]}`
      
  }
  
  return "longDesc";
}