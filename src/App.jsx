import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { AppLayout } from "../component/layout/AppLayout";
import { Home } from "../pages/Home";
import { BookIntroduction } from "../pages/BookIntroduction";
import { BookDetails } from "../pages/BookDetails";
import { AboutAuthor } from "../pages/AboutAuthor";
import { Articles } from "../pages/Articles";
import { ArticlesDetails } from "../pages/ArticlesDetails";
import { Miscellaneous } from "../pages/Miscellaneous";
import { MiscellaneousContentPage } from "../pages/MiscellaneousContentPage";
import { MiscellaneousContentDetails } from "../pages/MiscellaneousContentDetails";
import { VerificationPage } from "../pages/VerificationPage";
import { UserReview } from "../pages/UserReview";
import { ReadersLove } from "../pages/ReadersLove";
import { QuranLifeLessons } from "../pages/QuranLifeLessons";
import { QuranLifeLessonsDetails } from "../pages/QuranLifeLessonsDetails";
import { HadithLifeLessons } from "../pages/HadithLifeLessons";
import { HadithLifeLessonsDetails } from "../pages/HadithLifeLessonsDetails";
import { LifeLessons } from "../pages/LifeLessons";
import { LifeLessonsDetails } from "../pages/LifeLessonsDetails";

const buildAppRoutes = (prefix = "") => [
  { path: prefix || "/", element: <Home /> },
  { path: `${prefix}/books`, element: <BookIntroduction /> },
  { path: `${prefix}/books/:id`, element: <BookDetails /> },
  { path: `${prefix}/about`, element: <AboutAuthor /> },
  { path: `${prefix}/articles`, element: <Articles /> },
  { path: `${prefix}/articles/:id`, element: <ArticlesDetails /> },
  { path: `${prefix}/miscellaneous/video`, element: <Miscellaneous /> },
  {
    path: `${prefix}/miscellaneous`,
    element: <Navigate to={`${prefix}/miscellaneous/video`} replace />,
  },
  {
    path: `${prefix}/miscellaneous/culture`,
    element: <MiscellaneousContentPage category="culture" />,
  },
  {
    path: `${prefix}/miscellaneous/culture/:id`,
    element: <MiscellaneousContentDetails category="culture" />,
  },
  {
    path: `${prefix}/miscellaneous/travel`,
    element: <MiscellaneousContentPage category="travel" />,
  },
  {
    path: `${prefix}/miscellaneous/travel/:id`,
    element: <MiscellaneousContentDetails category="travel" />,
  },
  {
    path: `${prefix}/miscellaneous/history`,
    element: <MiscellaneousContentPage category="history" />,
  },
  {
    path: `${prefix}/miscellaneous/history/:id`,
    element: <MiscellaneousContentDetails category="history" />,
  },
  {
    path: `${prefix}/miscellaneous/politics`,
    element: <MiscellaneousContentPage category="politics" />,
  },
  {
    path: `${prefix}/miscellaneous/politics/:id`,
    element: <MiscellaneousContentDetails category="politics" />,
  },
  {
    path: `${prefix}/miscellaneous/worldview`,
    element: <MiscellaneousContentPage category="worldview" />,
  },
  {
    path: `${prefix}/miscellaneous/worldview/:id`,
    element: <MiscellaneousContentDetails category="worldview" />,
  },
  { path: `${prefix}/islam/quran-life-lessons`, element: <QuranLifeLessons /> },
  {
    path: `${prefix}/islam/quran-life-lessons/:id`,
    element: <QuranLifeLessonsDetails />,
  },
  { path: `${prefix}/islam/hadith-life-lessons`, element: <HadithLifeLessons /> },
  {
    path: `${prefix}/islam/hadith-life-lessons/:id`,
    element: <HadithLifeLessonsDetails />,
  },
  { path: `${prefix}/islam/life-lessons`, element: <LifeLessons /> },
  {
    path: `${prefix}/islam/life-lessons/:id`,
    element: <LifeLessonsDetails />,
  },
  { path: `${prefix}/verify`, element: <VerificationPage /> },
  { path: `${prefix}/UserReview`, element: <UserReview /> },
  {
    path: `${prefix}/user-review`,
    element: <Navigate to={`${prefix}/UserReview`} replace />,
  },
  {
    path: `${prefix}/user_review`,
    element: <Navigate to={`${prefix}/UserReview`} replace />,
  },
  { path: `${prefix}/readers-love`, element: <ReadersLove /> },
  {
    path: `${prefix}/readers_love`,
    element: <Navigate to={`${prefix}/readers-love`} replace />,
  },
  {
    path: `${prefix}/readerslove`,
    element: <Navigate to={`${prefix}/readers-love`} replace />,
  },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [...buildAppRoutes(""), ...buildAppRoutes("/en")],
  },
]);

export const App = () => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
};
