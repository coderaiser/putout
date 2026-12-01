const toFiles = (result) => Array
    .from(result.files)
    .filter(isNotDirectory);

const [error, files] = tryCatch(toFiles, result);
