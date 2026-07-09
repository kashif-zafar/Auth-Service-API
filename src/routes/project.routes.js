import { Router } from "express";
import {
  addMemberstoProject,
  getProjectMembers,
  getProjectbyId,
  getProjects,
  deleteMember,
  addMemberstoProject,
  updateMemberRole,
  deleteProject,
  updateProject,
  createProject,
} from "../controllers/project.controllers.js";
import { validate } from "../middlewares/validator.middlewares.js";
import { validateProjectPermission } from "../middlewares/project.middlewares.js";
import {
  createProjectValidator,
  addMembertoProjectValidator,
} from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { AvailableUserRole, UserRolesEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

router
  .route("/")
  .get(getProjects)
  .post(createProjectValidator(), validate, createProject);

router
  .route("/:projectId")
  .get(validateProjectPermission(AvailableUserRole), getProjectbyId)
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    createProjectValidator(),
    validate,
    updateProject,
  )
  .delete(validateProjectPermission([UserRolesEnum.ADMIN]), deleteProject);

router
  .route("/:projectId/members")
  .get(getProjectMembers)
  .post(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    addMembertoProjectValidator(),
    validate,
    addMemberstoProject,
  );

router
  .route("/:projectId/members/:userId")
  .put(validateProjectPermission([UserRolesEnum.ADMIN]), updateMemberRole)
  .delete(validateProjectPermission([UserRolesEnum.ADMIN]), deleteMember);
export default router;
