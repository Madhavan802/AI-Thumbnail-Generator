import bcrypt from "bcrypt";
export async function hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
}
export async function checkPassword(password, hashed) {
    return await bcrypt.compare(password, hashed);
}
