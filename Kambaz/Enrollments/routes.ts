import EnrollmentsDao from "./dao";
// Not in the book: the course layout's route protection (from A5) reads the
// signed-in user's enrollments. Enroll / unenroll live in Courses/routes.ts.
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const findEnrollmentsForUser = async (req, res) => {
    let { userId } = req.params;
    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      userId = currentUser._id;
    }
    const enrollments = await dao.findEnrollmentsForUser(userId);
    res.json(enrollments);
  };
  app.get("/api/users/:userId/enrollments", findEnrollmentsForUser);
}
