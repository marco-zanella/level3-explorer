function Edge(source, destination, label) {
    this.idEqual = function (that) {
        return source.isEqual(that.getSource())
            && destination.isEqual(that.getDestination());
    }
    
    
    this.getSource = function () {
        return source;
    }
    
    this.getDestination = function () {
        return destination;
    }
    
    this.getLabel = function () {
        return label;
    }
    
    
    var self = this;
    var source = source;
    var destination = destination;
    var label = label;
}
