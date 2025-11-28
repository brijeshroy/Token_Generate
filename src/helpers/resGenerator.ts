export const resGenerator = (name : string) =>{
    return {
    statusCode: 200,
    body: JSON.stringify({ message: `Hello, ${name}!` }),
  }
}