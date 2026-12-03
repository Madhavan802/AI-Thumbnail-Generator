import bcrypt ,{genSalt} from "bcrypt";

export async function hashPassword(password:string){
    const salt=await bcrypt.genSalt(10);
    const hash=await bcrypt.hash(password,salt);
    return hash;
}

export async function checkPassword(password:string,hashed:string){
    return await bcrypt.compare(password,hashed);
}