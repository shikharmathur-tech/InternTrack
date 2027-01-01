import express from 'express';

const app = express();

const port = 3000;

let internship = [
    {
        "id": 1,
        "company": "Google",
        "role": "Backend Intern",
        "location": "Remote",
        "stipend": 15000,
        "status": "Applied",
        "appliedDate": "2026-12-30",
        "deadline": "2027-01-15",
    },
    {
        "id": 2,
        "company": "Microsoft",
        "role": "Web Developer",
        "location": "Bangalore",
        "stipend": 20000,
        "status": "Shortlisted",
        "appliedDate": "2026-12-28",
        "deadline": "2027-01-20",
    }
];

const status = [
    "Saved",
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
];

let nextid = 3;

app.use(express.json());

function validateInternship(req, res, next) {
    const data = req.body;
    const isPatch = req.method === "PATCH";
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return res.status(400).json({
            message: "Invalid request body"
        });
    }

    if (!isPatch) {
        if (typeof data.company !== "string" || typeof data.role !== "string") {
            return res.status(400).json({
                message: "Company and role must be strings"
            });
        }

        if (!data.company.trim() || !data.role.trim()) {
            return res.status(400).json({
                message: "Company and role cannot be empty"
            });
        }
    }

    if (isPatch) {
        if (typeof data.company !== "undefined") {
            if (typeof data.company !== "string" || !data.company.trim()) {
                return res.status(400).json({
                    message: "Company must be a non-empty string"
                });
            }
        }

        if (typeof data.role !== "undefined") {
            if (typeof data.role !== "string" || !data.role.trim()) {
                return res.status(400).json({
                    message: "Role must be a non-empty string"
                });
            }
        }
    }

    if (typeof data.stipend !== "undefined") {
        if (!Number.isFinite(data.stipend) || data.stipend < 0) {
            return res.status(400).json({
                message: "Stipend must be a non-negative number"
            });
        }
    }

    if (typeof data.status !== "undefined") {
        if (!status.includes(data.status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }
    }

    next();
}

app.get('/', (req, res) => {
    res.send("Welcome to InternTrack API");
});

app.get('/api/internships', (req, res) => {
    let result = internship;
    const company = req.query.company;
    let location = req.query.location
    if (typeof company === 'string' && company) {
        result = result.filter(item => item.company.toLowerCase().includes(company.toLowerCase()));
        // return res.json(result);
    }

    const applicationStatus = req.query.status;
    if(applicationStatus !== undefined){
        result = result.filter(item=>item.status === applicationStatus);
        // return res.json(result);
    }
    if (typeof location === 'string' && location) {
        result = result.filter(item => typeof item.location === 'string' && item.location.toLowerCase().includes(location.toLowerCase()));
    }

    res.json(result);
});

app.get('/api/internships/:id', (req, res) => {
    const id = Number(req.params.id);

    const result = internship.find(item => item.id === id);

    if (!result) {
        return res.status(404).json({
            message: "Internship not found"
        });
    }

    res.json(result);
});

app.post('/api/internships', validateInternship, (req, res) => {
    const data = req.body;

    data.id = nextid;
    nextid++;

    internship.push(data);

    res.status(201).json(data);
});

app.put('/api/internships/:id', validateInternship, (req, res) => {
    const id = Number(req.params.id);

    const index = internship.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "id not found"
        });
    }

    const updatedData = req.body;

    updatedData.id = id;

    internship[index] = updatedData;

    res.status(200).json(updatedData);
});

app.patch('/api/internships/:id', validateInternship, (req, res) => {
    const id = Number(req.params.id);

    const index = internship.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "id not found"
        });
    }

    const updatedData = req.body;

    const mergeData = {
        ...internship[index],
        ...updatedData,
        id
    };

    internship[index] = mergeData;

    res.status(200).json(mergeData);
});

app.delete('/api/internships/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = internship.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "id not found"
        });
    }

    internship.splice(index, 1);

    res.status(200).json({
        message: "Internship deleted successfully"
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
