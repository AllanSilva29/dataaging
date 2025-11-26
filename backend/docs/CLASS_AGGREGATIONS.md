# Class and Aggregation Documentation

This document provides an overview of the main classes and aggregation functions used in the backend application.

## 1. Core Classes

The application is structured around several core classes that represent the main entities of the system.

### 1.1. `User`

Represents a user of the system.

- **`id`**: Unique identifier for the user.
- **`nome_completo`**: Full name of the user.
- **`cpf`**: Unique CPF of the user.
- **`telefone`**: Phone number of the user.
- **`sexo`**: Gender of the user.
- **`data_nascimento`**: Date of birth of the user.
- **`hashed_password`**: Hashed password for authentication.
- **`profile_type`**: Profile type of the user (e.g., `GESTOR`, `TECNICO`).
- **`cep`**: Postal code of the user's address.
- **`logradouro`**: Street of the user's address.
- **`numero`**: Number of the user's address.
- **`complemento`**: Complement of the user's address.
- **`bairro`**: Neighborhood of the user's address.
- **`municipio`**: Municipality of the user's address.
- **`uf`**: State of the user's address.
- **`matricula`**: Registration number for `GESTOR` users.
- **`registro_profissional`**: Professional registration for `TECNICO` users.
- **`especialidade`**: Specialty for `TECNICO` users.
- **`unidade_lotacao_id`**: ID of the health unit where the `TECNICO` user is assigned.

### 1.2. `FACTFPatient`

Represents a patient being evaluated with the FACT-F instrument.

- **`id`**: Unique identifier for the patient.
- **`nome_completo`**: Full name of the patient.
- **`cpf`**: Unique CPF of the patient.
- **`idade`**: Age of the patient.
- **`telefone`**: Phone number of the patient.
- **`email`**: Email of the patient.
- **`bairro`**: Neighborhood of the patient.
- **`unidade_saude_id`**: ID of the health unit where the patient is registered.
- **`diagnostico_principal`**: Main diagnosis of the patient.
- **`comorbidades`**: Comorbidities of the patient.
- **`tratamento_atual`**: Current treatment of the patient.
- **`data_cadastro`**: Date of registration of the patient.
- **`ativo`**: Indicates whether the patient is active.

**Relationships:**
- **`health_unit`**: Relationship with the `HealthUnit` class.
- **`evaluations`**: Relationship with the `FACTFEvaluation` class (one-to-many).

### 1.3. `FACTFEvaluation`

Represents an evaluation of a patient using the FACT-F instrument.

- **`id`**: Unique identifier for the evaluation.
- **`patient_id`**: ID of the patient being evaluated.
- **`data_avaliacao`**: Date of the evaluation.
- **`pontuacao_total`**: Total score of the evaluation (0-136).
- **`pontuacao_fadiga`**: Fatigue subscale score (0-52).
- **`classificacao_fadiga`**: Fatigue classification (e.g., `Sem Fadiga`, `Leve`, `Grave`).
- **`bem_estar_fisico`**: Physical well-being score (0-28).
- **`bem_estar_social`**: Social well-being score (0-28).
- **`bem_estar_emocional`**: Emotional well-being score (0-24).
- **`bem_estar_funcional`**: Functional well-being score (0-28).
- **`subescala_fadiga`**: Fatigue subscale score (0-52).
- **`respostas_detalhadas`**: Detailed answers of the evaluation.
- **`observacoes`**: Observations about the evaluation.
- **`profissional_responsavel`**: Professional responsible for the evaluation.

**Relationships:**
- **`patient`**: Relationship with the `FACTFPatient` class.

### 1.4. `IVCFPatient`

Represents a patient being evaluated with the IVCF-20 instrument.

- **`id`**: Unique identifier for the patient.
- **`nome_completo`**: Full name of the patient.
- **`cpf`**: Unique CPF of the patient.
- **`idade`**: Age of the patient.
- **`telefone`**: Phone number of the patient.
- **`bairro`**: Neighborhood of the patient.
- **`unidade_saude_id`**: ID of the health unit where the patient is registered.
- **`data_cadastro`**: Date of registration of the patient.
- **`ativo`**: Indicates whether the patient is active.

**Relationships:**
- **`health_unit`**: Relationship with the `HealthUnit` class.
- **`evaluations`**: Relationship with the `IVCFEvaluation` class (one-to-many).

### 1.5. `IVCFEvaluation`

Represents an evaluation of a patient using the IVCF-20 instrument.

- **`id`**: Unique identifier for the evaluation.
- **`patient_id`**: ID of the patient being evaluated.
- **`data_avaliacao`**: Date of the evaluation.
- **`pontuacao_total`**: Total score of the evaluation (0-40).
- **`classificacao`**: Classification of the evaluation (e.g., `Robusto`, `Em Risco`, `Frágil`).
- **`dominio_idade`**: Age domain score (0-5).
- **`dominio_comorbidades`**: Comorbidities domain score (0-5).
- **`dominio_comunicacao`**: Communication domain score (0-5).
- **`dominio_mobilidade`**: Mobility domain score (0-5).
- **`dominio_humor`**: Mood domain score (0-5).
- **`dominio_cognicao`**: Cognition domain score (0-5).
- **`dominio_avd`**: AVD domain score (0-5).
- **`dominio_autopercepcao`**: Self-perception domain score (0-5).
- **`comorbidades`**: Comorbidities of the patient.
- **`observacoes`**: Observations about the evaluation.

**Relationships:**
- **`patient`**: Relationship with the `IVCFPatient` class.

### 1.6. `PhysicalActivityPatient`

Represents a patient being evaluated for physical activity.

- **`id`**: Unique identifier for the patient.
- **`nome_completo`**: Full name of the patient.
- **`cpf`**: Unique CPF of the patient.
- **`idade`**: Age of the patient.
- **`telefone`**: Phone number of the patient.
- **`email`**: Email of the patient.
- **`bairro`**: Neighborhood of the patient.
- **`unidade_saude_id`**: ID of the health unit where the patient is registered.
- **`diagnostico_principal`**: Main diagnosis of the patient.
- **`comorbidades`**: Comorbidities of the patient.
- **`medicamentos_atuais`**: Current medications of the patient.
- **`data_cadastro`**: Date of registration of the patient.
- **`ativo`**: Indicates whether the patient is active.

**Relationships:**
- **`health_unit`**: Relationship with the `HealthUnit` class.
- **`evaluations`**: Relationship with the `PhysicalActivityEvaluation` class (one-to-many).

### 1.7. `PhysicalActivityEvaluation`

Represents an evaluation of a patient's physical activity.

- **`id`**: Unique identifier for the evaluation.
- **`patient_id`**: ID of the patient being evaluated.
- **`data_avaliacao`**: Date of the evaluation.
- **`light_activity_minutes_per_day`**: Minutes of light activity per day.
- **`light_activity_days_per_week`**: Days of light activity per week.
- **`moderate_activity_minutes_per_day`**: Minutes of moderate activity per day.
- **`moderate_activity_days_per_week`**: Days of moderate activity per week.
- **`vigorous_activity_minutes_per_day`**: Minutes of vigorous activity per day.
- **`vigorous_activity_days_per_week`**: Days of vigorous activity per week.
- **`sedentary_hours_per_day`**: Hours of sedentary behavior per day.
- **`screen_time_hours_per_day`**: Hours of screen time per day.
- **`total_weekly_moderate_minutes`**: Total weekly minutes of moderate activity.
- **`total_weekly_vigorous_minutes`**: Total weekly minutes of vigorous activity.
- **`who_compliance`**: Indicates whether the patient complies with WHO recommendations.
- **`sedentary_risk_level`**: Sedentary risk level (e.g., `Baixo`, `Moderado`, `Alto`).
- **`respostas_detalhadas`**: Detailed answers of the evaluation.
- **`observacoes`**: Observations about the evaluation.
- **`profissional_responsavel`**: Professional responsible for the evaluation.

**Relationships:**
- **`patient`**: Relationship with the `PhysicalActivityPatient` class.

## 2. Aggregation Functions

The application includes several services with aggregation functions that provide summarized data for the dashboards.

### 2.1. `FACTFDashboardService`

- **`get_summary_stats`**: Returns a summary of statistics for the FACT-F dashboard, including the total number of patients, the number of critical patients, the percentage of patients with severe fatigue, the average total score, and the monthly growth percentage.
- **`get_critical_patients`**: Returns a list of patients with critical fatigue levels, including their name, age, neighborhood, total score, fatigue score, classification, and evaluation date.
- **`get_fatigue_distribution_by_condition`**: Returns the distribution of fatigue levels by health conditions (e.g., Diabetes, Hypertension, Arthritis).
- **`get_monthly_evolution`**: Returns the monthly evolution of FACT-F scores, including the average total score, average fatigue score, and the number of evaluations per month.
- **`get_domain_distribution`**: Returns the average scores for each domain of the FACT-F instrument (Physical, Social, Emotional, Functional, and Fatigue).
- **`get_patient_domain_distribution`**: Returns the domain scores of a specific patient compared to the regional average.

### 2.2. `IVCFDashboardService`

- **`get_ivcf_summary`**: Returns a summary of statistics for the IVCF dashboard, including the total number of patients, the number of fragile patients, and the average score.
- **`get_domain_distribution`**: Returns the average scores for each domain of the IVCF-20 instrument (Age, Comorbidities, Communication, Mobility, Mood, Cognition, AVD, and Self-perception).
- **`get_region_averages`**: Returns the average IVCF-20 scores by region.
- **`get_monthly_evolution`**: Returns the monthly evolution of IVCF-20 scores.
- **`get_critical_patients`**: Returns a list of patients with critical IVCF-20 scores.
- **`get_all_patients`**: Returns a list of all patients with their IVCF-20 evaluations.
- **`get_curitiba_regions`**: Returns a list of valid regions in Curitiba.
- **`get_fragile_elderly_percentage`**: Returns the percentage of fragile elderly patients, with the option to filter by period, region, health unit, and age range.
- **`validate_filters`**: Validates the filters used in the dashboard.

### 2.3. `PhysicalActivityDashboardService`

- **`get_summary`**: Returns a summary of statistics for the physical activity dashboard, including the total number of patients evaluated, the percentage of patients who comply with WHO recommendations, the average sedentary hours, the total number of evaluations, and the number of compliant patients.
- **`get_critical_patients`**: Returns a list of patients with critical sedentary risk (more than 10 hours per day).
- **`get_activity_distribution`**: Returns the distribution of physical activity by intensity (light, moderate, and vigorous).
- **`get_sedentary_by_age`**: Returns the average sedentary hours by age range.
- **`get_sedentary_trend`**: Returns the trend of sedentary behavior over time for diabetic and hypertensive patients.
- **`get_who_compliance`**: Returns the number and percentage of patients who comply with WHO recommendations.
- **`get_all_patients_summary`**: Returns a summary of all patients with their latest physical activity evaluation.
