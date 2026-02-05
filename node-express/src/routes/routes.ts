// Example REST API endpoint
import { Router, Request, Response } from 'express';
import { generateRandomPackages, sortPackages } from '../package-logic';

const router = Router();

router.get('/api/status', (req: Request, res: Response) => {
  res.status(200).send({ status: 'Server is running', service: 'REST API' });
});

router.get('/api/packages/unsorted', (req: Request, res: Response) => {
  res.status(200).send({ packages: generateRandomPackages() });
});

router.post('/api/packages/sort', (req: Request, res: Response) => {
  const packages = req.body.packages;
  res.status(200).send({ packages: sortPackages(packages) });
});

export default router;