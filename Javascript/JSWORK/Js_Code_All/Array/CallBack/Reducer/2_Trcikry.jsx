const logs = [
  { status: "success" },
  { status: "error" },
  { status: "success" },
  {status:'error'}
];

const grouped = logs.reduce((acc, log) => {

  if (!acc[log.status])
      acc[log.status] = [];

  acc[log.status].push(log);

  return acc;

}, {});


console.log(grouped)


Iteration 1

Current object

log = { status: "success" }

Current accumulator

acc = {}
Step 1
acc[log.status]

means

acc["success"]

Current object

{}

There is no "success" property.

So

acc["success"]

is

undefined
Step 2
if (!acc["success"])

Since

undefined

is falsy,

this becomes

acc["success"] = [];

Now

acc = {
   success: []
}

Step 3

acc["success"].push(log)

Push the whole object

{
   success: [
      { status: "success" }
   ]
}

Return

acc
Iteration 2

Current log

{ status: "error" }

Current accumulator

{
   success: [
      { status: "success" }
   ]
}

Check

acc["error"]

doesn't exist

So create

acc["error"] = [];

Now

{
   success: [
      { status: "success" }
   ],
   error: []
}

Push

{
   success: [
      { status: "success" }
   ],
   error: [
      { status: "error" }
   ]
}
Iteration 3

Current log

{ status: "success" }

Current accumulator

{
   success: [
      { status: "success" }
   ],
   error: [
      { status: "error" }
   ]
}

Check

acc["success"]

Already exists.

So skip

acc["success"] = [];

Push

acc["success"].push(log)

Now

{
   success: [
      { status: "success" },
      { status: "success" }
   ],
   error: [
      { status: "error" }
   ]
}

Finished.

Start

acc = {}

        │
        ▼

status = success

{
 success:[]
}

        │
        ▼

Push

{
 success:[
   {status:"success"}
 ]
}

        │
        ▼

status = error

{
 success:[
   {status:"success"}
 ],
 error:[]
}

        │
        ▼

Push

{
 success:[
   {status:"success"}
 ],
 error:[
   {status:"error"}
 ]
}

        │
        ▼

status = success

Already exists

Push

{
 success:[
   {status:"success"},
   {status:"success"}
 ],
 error:[
   {status:"error"}
 ]
}