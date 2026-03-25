var nodes = [
    null,
    new Node(1, "ingresso"),
    new Node(2, "elfo pazzo [↓]"),
    new Node(3, "magia morta con pinnacolo"),
    new Node(4, "alu fiend"),
    new Node(5, "cornugon senza capo"),
    new Node(6, "demoni con capo [↑]"),
    new Node(7, "cornugon con capo [←]"),
    new Node(8, "magia selvaggia con quasit"),
    new Node(9, "glabrezu e salamandre"),
    new Node(10, "magia selvaggia con tiefling"),
    new Node(11, "cavalieri demoni"),
    new Node(12, "wraith demoniaco [→]"),
    new Node(13, "mazzo delle tante cose"),
    new Node(14, "al livello precedente"),
    new Node(15, "al livello successivo"),
    new Node(16, "uscita (esterno)")
];

var graph = new Graph();
for (var i = 1; i < nodes.length; ++i) {
    graph.addNode(nodes[i]);
}

graph
.addEdge(nodes[1], nodes[14], "north")
.addEdge(nodes[1], nodes[3], "east")
.addEdge(nodes[1], nodes[2], "south")
.addEdge(nodes[1], nodes[8], "west")

.addEdge(nodes[2], nodes[1], "north")
.addEdge(nodes[2], nodes[16], "south")

.addEdge(nodes[3], nodes[5], "north")
.addEdge(nodes[3], nodes[6], "east")
.addEdge(nodes[3], nodes[4], "south")
.addEdge(nodes[3], nodes[1], "west")

.addEdge(nodes[4], nodes[8], "north")
.addEdge(nodes[4], nodes[5], "east")
.addEdge(nodes[4], nodes[7], "south")
.addEdge(nodes[4], nodes[3], "west")

.addEdge(nodes[5], nodes[3], "north")
.addEdge(nodes[5], nodes[8], "east")
.addEdge(nodes[5], nodes[4], "south")
.addEdge(nodes[5], nodes[6], "west")

.addEdge(nodes[6], nodes[3], "north")
.addEdge(nodes[6], nodes[5], "south")

.addEdge(nodes[7], nodes[4], "north")
.addEdge(nodes[7], nodes[9], "south")

.addEdge(nodes[8], nodes[1], "north")
.addEdge(nodes[8], nodes[10], "east")
.addEdge(nodes[8], nodes[4], "south")
.addEdge(nodes[8], nodes[5], "west")

.addEdge(nodes[9], nodes[1], "north")
.addEdge(nodes[9], nodes[7], "east")
.addEdge(nodes[9], nodes[9], "south")
.addEdge(nodes[9], nodes[10], "west")

.addEdge(nodes[10], nodes[11], "north")
.addEdge(nodes[10], nodes[9], "east")
.addEdge(nodes[10], nodes[10], "south")
.addEdge(nodes[10], nodes[1], "west")

.addEdge(nodes[11], nodes[12], "north")
.addEdge(nodes[11], nodes[11], "east")
.addEdge(nodes[11], nodes[10], "south")
.addEdge(nodes[11], nodes[11], "west")

.addEdge(nodes[12], nodes[13], "north")
.addEdge(nodes[12], nodes[11], "south")

.addEdge(nodes[13], nodes[15], "east")
.addEdge(nodes[13], nodes[12], "west")
;
