const authMap=new Map();

function setMap(id,user){
    authMap.set(id,user);
}

function getMap(id){
   return authMap.get(id);
}

module.exports={setMap,getMap};