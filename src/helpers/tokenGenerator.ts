
import {v4 as uuidGenerator } from 'uuid'
export const tokenGenerator = (id:string) =>{
    console.log(`Token is ${id}`)
let tokenid;
    const uniqueSubstring = uuidGenerator().replaceAll("-","")
    console.log('The unique token subPart is ',uniqueSubstring)

    const requesterType = id.substring(0,3).toLowerCase();
    console.log('requester Type is',requesterType)

    switch (requesterType){
        case 'cus':{
            tokenid = ('cust').concat(uniqueSubstring)
            break;
        }

        case 'emp':{
            tokenid = ('emp').concat(uniqueSubstring)
            break;
        }
        default :{
            throw new Error('Wrong Id Type Provided')
        }
    }
    console.log(`token id generated is ${tokenid}`)
    return tokenid ;
    
}