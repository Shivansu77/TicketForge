import express,{Request,Response} from 'express';
import authRoute from './modules/auth/authRoute';
import eventsRoute from './modules/events/eventsRoute';

const app = express();
app.use(express.json());

app.use('/auth', authRoute);
app.use('/events', eventsRoute);


app.listen(8000,()=>{
    console.log('server running at port 8000');
})
