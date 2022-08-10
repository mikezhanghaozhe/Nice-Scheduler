import nextConnect from 'next-connect';
import clientPromise from './mongodb';

const middleware = nextConnect();

async function database(req, res, next) {
  const client = await clientPromise;
  req.dbClient = client;
  req.db = client.db(process.env.USERINFO_DB);
  return next();
}

middleware.use(database);

export default middleware;