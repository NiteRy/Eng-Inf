// Complementa os enunciados extraídos com as tabelas de resolução reconstruídas.
for (const documentData of DATA.documents) {
    for (const exercise of documentData.exercises) {
        const key = `${documentData.filename}:${exercise.number}:solution`;
        const table = QUIZ_TABLES[key];
        if (!exercise.solution && table) {
            exercise.solution = `${table.caption}. ${table.marker}`;
        }
    }
}
