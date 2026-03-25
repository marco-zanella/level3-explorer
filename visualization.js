function visualize(graph) {
    function compact_edge_label(label) {
        return label === "north" ? "N"
             : label === "east" ? "E"
             : label === "south" ? "S"
             : label === "west" ? "W"
             : "?";
    }
    
    
    var data = new vis.DataSet(
        graph.getNodesAsArray().map(function (node) {
            return {
                id: node.getId(),
                label: node.getLabel(),
                shape: 'box',
                widthConstraint: { maximum: 100 }
            }
        })
    );


    var edges = new vis.DataSet(
        graph.getEdgesAsArray().map(function (edge) {
            return {
                from: edge.getSource().getId(),
                to: edge.getDestination().getId(),
                arrows: 'to',
                label : compact_edge_label(edge.getLabel())
            }
        })
    );
    
    
    var container = document.getElementById('map');
    var data = {
        nodes: data,
        edges: edges
    };
    var options = {
        'edges': {
            'smooth': {
                'forceDirection': 'none'
            }
        },
        'physics': {
            'repulsion': {
                'nodeDistance': 175,
                'centralGravity': 0.5,
                'springConstant': 0.1
            },
            'minVelocity': 0.75,
            'solver': 'repulsion'
        }
    }
    
    var network = new vis.Network(container, data, options);
    
    return network;
}



visualize(graph);



$(function () {
    var select_source = $('#select_source');
    var select_destination = $('#select_destination');
    
    graph.getNodesAsArray().map(function (node) {
        var option = $('<option>').html(node.getLabel()).val(node.getId());
        select_source.append(option);
        select_destination.append(option.clone());
    });
    
    $('#find_path_button').click(function () {
        var path_info = $('#path_info');
        var source = graph.getNode(select_source.val());
        var destination = graph.getNode(select_destination.val());
        var path = graph.getShortestPath(source, destination);

        path_info.html("");
        for (var i = 0; i < path.length; ++i) {
            var node = path[i];
            var next_node = (i + 1 < path.length) ? path[i + 1] : null;
            
            var node_label = $('<span>').addClass('node-label').html(node.getLabel);
            path_info.append(node_label);
            
            if (next_node) {
                var direction = graph.getEdge(node, next_node).getLabel();
                var direction_label = $('<span>').addClass('direction-label').html(direction);
                path_info.append(direction_label);
            }
        }
    });
});
