function Node(id, label) {
    this.isEqual = function (that) {
        return id == that.getId();
    }
    
    
    this.getId = function () {
        return id;
    }
    
    this.getLabel = function () {
        return label;
    }
    
    
    var self = this;
    var id = id;
    var label = label;
}
