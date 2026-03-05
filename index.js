
import { connect } from "./connect.js";
import { userModel } from "./user.modle.js";
connect()


async function run() {
  try {

    //creation ///////////////////
    
    // const user = await userModel.create({
    //   name: "Tesl", age: 3,
    //   address: {
    //     street: "no1",
    //   }
    // })
    // user.name = "pakistan"
    // user.save()

    //creation //////////////////

    // const user=new userModel({name:"test",age:4})
    // await user.save()

    //querys  ////////////////////

    // const user =await userModel.where("name").equals("test")
    // const user = await userModel.where("age").gt(3).lt(21).where("name").equals("test").limit(1).select("-age").populate("bestfriend")

    //methods ///////////////////////
    // const user = await userModel.findOne({ age: 3 })
    // user.sayHi()

    //statics /////////////////////////
    // console.log(await userModel.findByName("test"))

    //query object ////////////////////////

    // const users= await  userModel.find().by3age()

    //virtuals ///////////////////////////////

    // const user = await userModel.findOne({ name: "test" })
    // console.log(user) //here u will not see lastname
    // console.log(user.lastname) // here u will see lastname as it is calcualted when we need it  and it does not store in db

    //middlewears  ///////////////////////////

    // const user = await userModel.create({ age: 2, name: "ssrf" })
    // user.age = 4
    // console.log(await user.save())

    //crud /////////////////////////////////
    
    // console.log(await userModel.find({}, { name: 1, _id: -1 }))
    // const data = await userModel.updateMany({ age: 2}, { $set: {age:4} },{upsert:true})
    // const data = await userModel.insertOne({fname:"index9",age:4})
    // console.log(data)
  } catch (err) {
    console.log(err.message)
  }
}

run()


