# Run from the extracted course project root.
source("labs/lab_01_completed.R", echo = FALSE)
stopifnot(nrow(student_data) == 10L,
          nrow(students_7plus) == 7L,
          sleep_summary$mean_sleep == 7,
          sleep_summary$median_sleep == 7,
          nrow(students_2plus) == 6L,
          abs(study_summary$mean_study - 1.9) < 1e-12,
          study_summary$median_study == 2,
          inherits(sleep_plot, "ggplot"),
          inherits(study_plot, "ggplot"))
# A clean session must also be able to run the student script.
source("labs/lab_01_student.R", echo = FALSE, local = new.env())
cat("Lab 01 scripts and numerical results passed.\n")
