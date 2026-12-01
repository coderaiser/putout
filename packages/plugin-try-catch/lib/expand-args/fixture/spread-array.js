const toFiles = (result) => [...result.files].filter(isNotDirectory);
const [error, files] = tryCatch(toFiles, result);
