const express = require('express');
const app = express();
const PORT = 3000; 

app.use(express.json()); 


let events = [{
    id: "taking-the-leap-entrepreneurship",
    title: "Taking the leap into Entrepreneurship: My Journey",
    startDateTime: "2025-09-15T18:00:00-07:00",
    endDateTime: "2025-09-15T19:00:00-07:00",
    location: "Student Union Theatre"
}]

app.post('/create-events', (req, res) => {
    const {title, startDateTime, endDateTime, location, createdBy} = req.body;
    
    if (!title || !startDateTime|| !endDateTime || !location || !createdBy)
        res.status(400).send({message: "Missing one or more properties"});
    else{

        //create id by lowercasing and replacing spaces with -
        const id = title.toLowerCase().replace(/\s+/g, "-"); 

        const newEvent = {id, title, startDateTime, endDateTime, location};
        events.push(newEvent);
        res.status(201).send(events);
    }
})

app.get('/events', (req, res) => {
    res.status(200).send(events);

})

app.get('/events/:id', (req, res) => {
    const id = req.params.id;
    const event = events.find(e => e.id === id)

    if (event) {
        res.status(200).send(event);
    } else {
        res.status(200).send(event);
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

})

