# Elementary Statistics for Psychology | Laboratory 01
# Fred J. Pasquarella, M.A.
# Open Elementary-Statistics.Rproj first. Run sections in order.
# Installation is a one-time step in the online setup guide, NOT here.

# 0.1 LOAD PACKAGES ------------------------------------------------
library(readr)
library(dplyr)
library(ggplot2)

# 0.2 FIRST CALCULATION --------------------------------------------
# Convert hours into minutes
hours <- 7
minutes <- hours * 60
minutes

# 1.1 DEFINE THE QUESTION -----------------------------------------
# How much sleep did the surveyed students report, and how many
# reported sleeping at least seven hours the previous night?
# Unit: one student. Sample: ten fictional observations.
# Before running the next section, describe the target and limits.
# Response: Describe the ten students, not all college students.

# 2.1 IMPORT ------------------------------------------------------
student_data <- read_csv("data/student_wellbeing.csv")

# 2.2 INSPECT -----------------------------------------------------
glimpse(student_data)
head(student_data)
nrow(student_data)
summary(student_data)
# What is one row? What are the units? Are values plausible?
# Response: One row is one student; hours are reported for the previous night/day.

# 2.3 CHECK QUALITY -----------------------------------------------
student_data |>
  filter(is.na(sleep_hours))
# Check for repeated IDs; a zero-row result means no ID repeats.
student_data |>
  count(student_id) |>
  filter(n > 1)
# Are any sleep measurements missing? What does the data not tell us?
# Response: No missing sleep values or repeated IDs; quality and typical sleep are unknown.

# 3.1 PREPARE -----------------------------------------------------
# No observations need removal in this complete teaching dataset.
# Keep the original dataset for the denominator. Create a subset.
students_7plus <- student_data |>
  filter(sleep_hours >= 7)

# 4.1 VISUALIZE ---------------------------------------------------
sleep_plot <- student_data |>
  ggplot(aes(x = sleep_hours)) +
  geom_bar(fill = "#176B70") +
  labs(title = "Reported Sleep Duration",
       x = "Hours of sleep",
       y = "Number of students") +
  theme_minimal()

print(sleep_plot)
# Describe the shape, range, and most frequent reported value.
# Response: Values range from 5 to 9; the most frequent value is 7 (four students).

# 5.1 SUMMARIZE ---------------------------------------------------
sleep_summary <- student_data |>
  summarise(
    students = n(),
    mean_sleep = mean(sleep_hours),
    median_sleep = median(sleep_hours)
  )

sleep_summary

# 5.2 COUNT AND PERCENTAGE ----------------------------------------
nrow(students_7plus)
nrow(students_7plus) / nrow(student_data) * 100
# Why do we divide by nrow(student_data), not nrow(students_7plus)?
# Response: Seven of the original ten students met the threshold.

# 6.1 EVALUATE ----------------------------------------------------
# Does the result answer the question? Check n, range and units.
# Can we generalize or infer cause? Why or why not?
# Response: Results describe the fictional sample, not a representative population or causal effect.

# 7.1 COMMUNICATE -------------------------------------------------
# Formal: Mean and median sleep were both 7 hours (range 5-9);
# 7 of 10 students (70%) reported at least 7 hours.
# Plain language: Most surveyed students reported at least 7 hours.
# Do not generalize to other students or infer effects on stress.

# 8.1 INDEPENDENT PRACTICE ----------------------------------------
# Step 1: Define the question
# How much time did students report studying, and what percent
# reported studying at least two hours?

# Step 2: Inspect the data
student_data |>
  select(student_id, study_hours)

student_data |>
  filter(is.na(study_hours))

# Step 3: Prepare the data
students_2plus <- student_data |>
  filter(study_hours >= 2)

# Step 4: Visualize the data
study_plot <- student_data |>
  ggplot(aes(x = study_hours)) +
  geom_bar(fill = "#176B70") +
  labs(title = "Reported Study Duration",
       x = "Hours of study", y = "Number of students") +
  theme_minimal()
print(study_plot)

# Step 5: Conduct the analysis
study_summary <- student_data |>
  summarise(students = n(), mean_study = mean(study_hours),
            median_study = median(study_hours))
study_summary
nrow(students_2plus)
nrow(students_2plus) / nrow(student_data) * 100

# Step 6: Evaluate the results
# Denominator: 10 students with complete study hours. Range: 0-4 hours.

# Step 7: Communicate the findings
# Formal: Mean study time was 1.9 hours, median 2 hours (range 0-4);
# 6 of 10 students (60%) reported at least 2 hours.
# Plain language: Six of the ten surveyed students studied at least two hours.
# Limitation: This small fictional sample cannot represent all students.
