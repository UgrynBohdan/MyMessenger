import mongoose from 'mongoose'

const MONGO_HOST = process.env.MONGO_HOST
const MONGO_PORT = process.env.MONGO_PORT
const USERNAME = process.env.MONGO_USERNAME
const PASSWORD = process.env.MONGO_PASSWORD

const mongoUri = `mongodb://${MONGO_HOST}:${MONGO_PORT}`
console.log(mongoUri);


const connectMongo = async () => {
  try {
    await mongoose.connect(mongoUri as string, {
        user: USERNAME,
        pass: PASSWORD,
        dbName: 'MyMessenger'
    })
    await mongoose.connection.dropDatabase()
    console.log('✅ MongoDB connected')
  } catch (err) {
    console.error('❌ MongoDB connection error:', err)
  }
}

export default connectMongo