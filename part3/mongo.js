const mongoose = require('mongoose')
require('dotenv').config()

const password = process.env.MONGODB_PASSWORD

const url = `mongodb+srv://fpasan22_db_user:${password}@cluster0.tqwjy7i.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery',false)

mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})

const Note = mongoose.model('Note', noteSchema)

Note.find({}).then(result => {
  result.forEach(note => {
    console.log(note)
  })
  mongoose.connection.close()
})