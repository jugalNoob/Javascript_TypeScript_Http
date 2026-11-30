let batch = []

let timer = null

const batch_size = 5

const batch_time = 5000

function flushBatch(){

    if(batch.length === 0){

        return
    }

    const currentbatch = [...batch]

    batch = []

    clearTimeout(timer)

    timer = null

    insertIntoDB(currentbatch)
}

async function insertIntoDB(currentbatch){

    try {

        const savedata = await mainuser.insertMany(currentbatch)

        console.log('DB Insert:', savedata)

    } catch (error) {

        console.log('Insert Failed:', error)

        // restore failed data
        batch.unshift(...currentbatch)
    }
}

const postuser = async (req,res) => {

    try {

        const { name, email } = req.body

        // add into memory batch
        batch.push({ name, email })

        console.log('Added:', { name, email })

        // size-based flush
        if(batch.length >= batch_size){

            flushBatch()
        }

        // start timer once
        if(!timer){

            timer = setTimeout(() => {

                flushBatch()

            }, batch_time)
        }

        res.status(200).json({
            message: 'User Added To Batch'
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({
            error: 'Server Error'
        })
    }
}


API Request
    ↓
POST /user
    ↓
Add user into memory batch
    ↓
Check:
batch >= 5 ?
    ↓ YES
Immediate DB bulk insert

OR

wait max 5 seconds
    ↓
time flush