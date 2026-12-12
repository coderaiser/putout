const isArchive = (name) => {
    for (const extension of ARCHIVE_EXTENSIONS) {
        if (name.endsWith(extension)) {
            return true;
        }
    }
    
    return false;
};
