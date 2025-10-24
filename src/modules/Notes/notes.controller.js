import { Router } from "express";
import * as service from './service/notes.service.js'
import authenticationMiddleware from "../../middlewares/authentication.middleware.js";

const notesController=Router()

notesController.post('/create',authenticationMiddleware,service.createNoteService)
notesController.patch('/update/:noteId',authenticationMiddleware,service.updateNoteService)
notesController.put('/replaceNote/:noteId',authenticationMiddleware,service.replaceNoteService)
notesController.delete('/deleteNote/:noteId',authenticationMiddleware,service.deleteNoteService)
notesController.get('/getNoteById/:noteId',authenticationMiddleware,service.getNoteByIdService)
notesController.patch('/updateAllNotesTitle',authenticationMiddleware,service.updateAllNotesTitleService)
notesController.get('/PaginatedNotes',authenticationMiddleware,service.getPaginatedNotesService)
notesController.get('/getNoteByContent',authenticationMiddleware,service.getNoteByContentService)
notesController.get('/noteWithUser',authenticationMiddleware,service.noteWithUserService)
notesController.get('/aggregateTitle',authenticationMiddleware,service.aggregateTitleService)
notesController.delete('/deleteAll',authenticationMiddleware,service.deleteNotesService)


export default notesController;