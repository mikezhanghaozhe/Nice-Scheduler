import React from 'react';

export class Classcard {

    constructor(name, userSession, catalogInfo, ysToInstrDic, instrToYsDic){
        this.id = Date.now();
        this.className = name
        this.userSession = userSession
        this.catalogInfo = catalogInfo
        this.ysToInstrDic = ysToInstrDic
        this.instrToYsDic = instrToYsDic
    }
  
}
