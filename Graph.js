function Graph() {
    this.hasNode = function (node) {
        return nodes.hasOwnProperty(node.getId());
    }
    
    this.hasEdge = function (source, destination) {
        return adjacency_list.hasOwnProperty(source.getId())
            && adjacency_list[source.getId()].hasOwnProperty(destination.getId());
    }
    
    
    this.getNode = function (node_id) {
        if (!nodes.hasOwnProperty(node_id)) {
            console.log("Trying to access a non-existing node.");
            return null;
        }
        
        return nodes[node_id];
    }
    
    this.getEdge = function (source, destination) {
        if (!self.hasEdge(source, destination)) {
            console.log("Trying to access a non-existing edge.");
            return null;
        }
        
        return new Edge(
            source,
            destination,
            adjacency_list[source.getId()][destination.getId()].label
        );
    }
    
    this.getNodesAsArray = function () {
        var result = [];
        for (var node_id in nodes) {
            result.push(nodes[node_id]);
        }
        
        return result;
    }
    
    this.getEdgesAsArray = function () {
        var edges = [];
        for (var source_id in adjacency_list) {
            var source = nodes[source_id];
            for (var destination_id in adjacency_list[source_id]) {
                var destination = adjacency_list[source_id][destination_id];
                edges.push(new Edge(source, destination.node, destination.label));
            }
        }
        
        return edges;
    }
    
    /**
     * Dijkstra's algorithm.
     */
    this.getShortestPath = function (source, destination) {
        var infinity = Number.MAX_SAFE_INTEGER;
        
        // Initialization
        var Q = self.getNodesAsArray();
        var distance = {};
        var previous = {};
        for (var i = 0; i < Q.length; ++i) {
            var node = Q[i];
            distance[node.getId()] = infinity;
            previous[node.getId()] = null;
        }
        
        distance[source.getId()] = 0;
        
        while (Q.length > 0) {
            var u = Q[0];
            for (var i = 1; i < Q.length; ++i) {
                if (distance[Q[i].getId()] < distance[u.getId()]) {
                    u = Q[i];
                }
            }
            
            Q.splice(Q.indexOf(u), 1);
            
            if (u.isEqual(destination)) {
                var current = destination;
                var path = [];
                while (current) {
                    path.push(current);
                    current = nodes[previous[current.getId()]];
                }
                return path.reverse();
            }
            
            for (var i in adjacency_list[u.getId()]) {
                var v = adjacency_list[u.getId()][i].node;
                if (Q.indexOf(v) === -1) {
                    continue;
                }
                var alternative = distance[u.getId()] + 1;
                if (alternative < distance[v.getId()]) {
                    distance[v.getId()] = alternative;
                    previous[v.getId()] = u.getId();
                }
            }
        }
    }
    
    
    this.addNode = function (node) {
        nodes[node.getId()] = node;
        adjacency_list[node.getId()] = {};
        return self;
    }
    
    this.addEdge = function (source, destination, label) {
        if (!this.hasNode(source) || !this.hasNode(destination)) {
            console.log("Trying to add arc from/to non-existing node(s).");
            return self;
        }
        
        adjacency_list[source.getId()][destination.getId()] = {
            label: label,
            node: destination
        };
        return self;
    }
    
    var self = this;
    var nodes = {};
    var adjacency_list = {};
}
