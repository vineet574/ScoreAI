public class StudyPlanGenerator {

    public static String generatePlan(int score) {

        if(score >= 80) {
            return "Excellent performance. Study 1 hour daily and solve advanced problems.";
        }

        if(score >= 60) {
            return "Good performance. Study 2 hours daily and revise weak subjects.";
        }

        return "Needs improvement. Study 3 hours daily, revise basics, and complete practice tests.";
    }

    public static void main(String[] args) {

        int score = 55;

        String plan = generatePlan(score);

        System.out.println(plan);
    }
}