import express from "express";
import router from "./routes.js";

const routes = (app) => {
    app.use(express.json());
    
    app.route("/").get((req, res) => {
        res.status(200).send('subiu');
    })

    app.use(router);
};

export default routes;