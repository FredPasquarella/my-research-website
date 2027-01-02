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
# Response:
#

# 2.1 IMPORT ------------------------------------------------------
student_data <- read_csv("data/student_wellbeing.csv")

# 2.2 INSPECT -----------------------------------------------------
glimpse(student_data)
head(student_data)
nrow(student_data)
summary(student_data)
# What is one row? What are the units? Are values plausible?
# Response:
#

# 2.3 CHECK QUALITY -----------------------------------------------
student_data |>
  filter(is.na(sleep_hours))
# Check for repeated IDs; a zero-row result means no ID repeats.
student_data |>
  count(student_id) |>
  filter(n > 1)
# Are any sleep measurements missing? What does the data not tell us?
# Response:
#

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
# Response:
#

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
# Response:
#

# 6.1 EVALUATE ----------------------------------------------------
# Does the result answer the question? Check n, range and units.
# Can we generalize or infer cause? Why or why not?
# Response:
#

# 7.1 COMMUNICATE -------------------------------------------------
# Formal research result:
#
# Plain-language stakeholder summary:
#
# What should the audience NOT conclude?
#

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
# TODO: Create students_2plus by adapting section 3.1.

# Step 4: Visualize the data
# TODO: Adapt section 4.1. Change the plot title and axis labels.

# Step 5: Conduct the analysis
# TODO: Adapt sections 5.1 and 5.2 for study_hours and students_2plus.

# Step 6: Evaluate the results
# TODO: Are the denominator and units correct? What can this sample tell us?

# Step 7: Communicate the findings
# Formal research result:
#
# Plain-language summary for a stakeholder:
#
# Limitation:
#
