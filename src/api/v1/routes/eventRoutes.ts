import { Router } from 'express';
import * as controller from '../controllers/eventControllers';

const router = Router();

router.post('/', controller.createEvent);
router.get('/', controller.getAllEvents);
router.get('/:id', controller.getEventById);
router.put('/:id', controller.updateEvent);
router.delete('/:id', controller.deleteEvent);

export default router;