
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "https://cloud.mongodb.com/v2/688ba07ed96cfe29cf9ab7cd#/metrics/replicaSet/688ba6ea00925e271023674c/explorer/bd_alunoDs://gustavosilva2116@admin:123321@mobile01-31-07-2025.0vqovkp.mongodb.net/?retryWrites=true&w=majority&appName=Mobile01-31-07-2025";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);
