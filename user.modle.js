import mongoose from "mongoose";

function myplugin(schema, options) {
    schema.add({
        plugin: {
            type: Date,
            default: Date.now
        }
    })
}

const addressSchema = new mongoose.Schema({

    street: String,
    city: String

})

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 2,
        maxlength: 6,
        immutable: true,
        lowercase: true
    },
    age: {
        type: Number,
        required: true,
        min: 2,
        max: 5,
        validate: {
            validator: v => v % 2 == 0, //custom validation
            message: props => `${props.value} is not event number`
        }

    },
    createdAt: {
        type: Date,
        default: () => Date.now()//new Date() runs once when the schema is created, not when a document is created. So every document will get the exact same timestamp (the time when your server started).
        //instead use data.now function refrence or above function expression

    },
    fname:String,
    lname:String,
    indextry:Number,
    bestfriend: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Users"
    },
    hobbies: [String],
    address: addressSchema,
    tag:[String]


},
{  capped: { size: 1024, max: 2}} //capped collections
)


//single field index
userSchema.index({ indextry: 1 }, { unique: true,sparse:true })
//compund index
userSchema.index({fname:1,lname:1},{sparse:true})

//multikey index
userSchema.index({tag:1},{sparse:true})

//methods
userSchema.methods.sayHi = function () {
    //here we can not use arrow function  bcz we have to use `this` to refrence selected  document

    console.log(`Hi my name is ${this.name}`)

}
//statics
userSchema.statics.findByName = function (name) {

    return this.where("name").equals(name)
}

//query
userSchema.query.by3age = function () {
    return this.where("age").equals(3)
r}

//virtuals

userSchema.virtual("lastname").get(function () {
    return this.name + "ssrf"
})


//middlewares
//pre
userSchema.pre("save", function (next) {
    if (this.age == 4) {
        this.name = "modify ssdf"
    }
})

//post
userSchema.post("save", function (doc, next) {
    doc.sayHi()
    next()
})

userSchema.plugin(myplugin)

const userModel = mongoose.model("Users", userSchema)
export { userModel }

///////////////////////////////////////////////////////
//////////// catch ////////////////////////////

//In Mongoose, built-in and custom validations run automatically only on create() and save() (not on update operations unless you enable runValidators: true).
