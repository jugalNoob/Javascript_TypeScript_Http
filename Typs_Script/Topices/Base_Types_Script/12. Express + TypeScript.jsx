12. Express + TypeScript
import express from "express";

const app=express();

app.get("/",(req,res)=>{

    res.json({

        message:"Hello"
    });
});

app.listen(3000);

Typed Request

import {Request,Response} from "express";

app.get("/",(req:Request,res:Response)=>{

    res.send("Hello");
});