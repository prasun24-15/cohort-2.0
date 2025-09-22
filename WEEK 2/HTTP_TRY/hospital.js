const express = require('express')
const app = express()

let users = [
    {
        name: "John",
        kidneys: [
            { healthy: true },
            { healthy: false }
        ]
    }
]
app.use(express.json())
app.get('/', function (req, res) {
    const johnKidneys = users[0].kidneys
    const numberofkidneys = johnKidneys.length
    let healthKidneys = 0

    for (let i = 0; i < numberofkidneys; i++) {
        if (johnKidneys[i].healthy) {
            healthKidneys++
        }
    }

    const numberofunhealthykidneys = numberofkidneys - healthKidneys

    res.json({
        numberofkidneys,
        healthKidneys,
        numberofunhealthykidneys
    })
})
app.post('/',function(req,res)
{
    const ishealthy=req.body.healthy
    users[0].kidneys.push({healthy:ishealthy})
    res.json({
        msg:"Done!"
    })
})

app.listen(3000)
