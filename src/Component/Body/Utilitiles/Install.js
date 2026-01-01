
export const getStoredList = () => {
    const storedData = localStorage.getItem('storeList');
    if (storedData) {
        return JSON.parse(storedData);
    }
    return [];
};


export const addToStoredList = (id) => {
    const storedData = getStoredList();
    const isExist = storedData.includes(id);

    if (isExist) {
        
        return { success: false, message: 'This item is already installed!' };
    } else {
        storedData.push(id);
        localStorage.setItem('storeList', JSON.stringify(storedData));
        return { success: true, message: 'Successfully installed!' };
    }
};