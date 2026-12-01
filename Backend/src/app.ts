import express,{Request,Response} from 'express';
import { prisma } from './lib/prisma';
import authRoute from './modules/auth/authRoute';

const app = express();
app.use(express.json());
app.use('/auth', authRoute);


app.get('/home', (req: Request, res: Response) => {
    res.end('helloworld');
});
app.get('/tickets', (req: Request, res: Response) => {
  res.json({ message: 'ok' });
});


app.listen(8000,()=>{
    console.log('server running at port 8000');
})
