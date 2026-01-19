const inventory = []

export const addItem = function(name){
    inventory.push(name)
}

export const removeItem = function(name){
    const itemToRemove = inventory.indexOf(name)
    if  (itemToRemove !== -1){
        inventory.splice(itemToRemove, 1)}
}

export const listItems = function(){
    console.log(inventory)
}