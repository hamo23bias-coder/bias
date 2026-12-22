import { Router, type IRouter } from "express";
import healthRouter from "./health";
import projectRequestsRouter from "./projectRequests";
import portfolioRouter from "./portfolio";
import authRouter from "./auth";
import adminLeadsRouter from "./adminLeads";
import adminPortfolioRouter from "./adminPortfolio";
import adminOverviewRouter from "./adminOverview";
import blogRouter from "./blog";
import analyticsRouter from "./analytics";
import aiStudioRouter from "./aiStudio";
import aiAssistantRouter from "./aiAssistant";
import adminAiRouter from "./adminAi";
import cronRouter from "./cron";

const router: IRouter = Router();

router.use(healthRouter);
router.use(projectRequestsRouter);
router.use(portfolioRouter);
router.use(authRouter);
router.use(adminLeadsRouter);
router.use(adminPortfolioRouter);
router.use(adminOverviewRouter);
router.use(blogRouter);
router.use(analyticsRouter);
router.use(aiStudioRouter);
router.use(aiAssistantRouter);
router.use(adminAiRouter);
router.use(cronRouter);

export default router;
