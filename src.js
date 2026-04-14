app.get("/users", async (req, res) => {
    let { user_id = "no_UserId", page = 1, count = 10 } = req.query;

    if (user_id === "no_UserId"){
        return res.status(400).send({message: "You can not enter!"});
    }

    page = parseInt(page) || 1;
    count = parseInt(count) || 10; 

    if ( (await query(USER, user_id)).length === 0){
        return res.status(400).send({message: "You can not enter!"});
    }

    if ( (await query(USER, user_id))[0].is_admin === false){
        return res.status(400).send({message: "You can not enter!"});
    }

    res.status(200);
    const users = await query(USERS, page, count );

    return {
        users
    }

});
