let batch = []

let timer = null


let batch_size=5

let batch_time=5000


function addToBatch(item){

    batch.push(item)


    if(batch.length > batch_size){ // first check limit of  number in batching 

        flushBatch()
        
    }


    if(!timer){ /// check Timer of batching ------------------>>>

        timer=setTimeout(()=>{

            flushBatch()
        },batch_time)
    }

}


Incoming Events
       ↓
Memory Batch
       ↓
 ┌───────────────┐
 │ Size >= 5 ?   │── YES ──→ Flush
 └───────────────┘
         ↓ NO
 Wait Max 5 Seconds
         ↓
      Flush


function  flushBatch()
{

}




Incoming Events
       ↓
Add Item To Batch
       ↓
Check Size Condition
(batch >= 5 ?)
       ↓
 ┌───────────────┐
 │ YES           │
 └───────────────┘
       ↓
Immediate Flush
       ↓
Clear Timer
       ↓
DONE

       OR

 ┌───────────────┐
 │ NO            │
 └───────────────┘
       ↓
Check Timer Exists?
       ↓
 ┌───────────────┐
 │ NO TIMER      │
 └───────────────┘
       ↓
Start Timer Once
       ↓
Wait 5 Seconds
       ↓
Time Flush



Incoming Events
       ↓
Memory Batch
       ↓
 ┌──────────────────┐
 │ batch >= 5 ?     │
 └──────────────────┘
        ↓ YES
   Immediate Flush
        ↓
       DONE

        ↓ NO
 Start Timer Once
        ↓
 Wait 5 Seconds
        ↓
 Time Flush



 :::::::::::::::: ------------------->>> Second part ------------------->>


 