import { Component, OnInit } from '@angular/core';
import { Network } from 'vis-network';

interface Edge {
  from: string;
  to: string;
  weight: number;
}

@Component({
  selector: 'app-dijkstra-graph',
  templateUrl: './dijkstra-graph.component.html',
  styleUrls: ['./dijkstra-graph.component.css']
})
export class DijkstraGraphComponent implements OnInit {
  vertices: string[] = [];
  edges: Edge[] = [];
  from = '';
  to = '';
  graphData: any;

  ngOnInit(): void {
    this.drawGraph();
  }

  addVertex(vertex: string) {
    if (vertex && !this.vertices.includes(vertex)) {
      this.vertices.push(vertex);
    }
  }

  addEdge(from: string, to: string, weight: number) {
    this.edges.push({ from, to, weight });
  }

  dijkstra(start: string) {
    const distances: { [key: string]: number } = {};
    const previous: { [key: string]: string | null } = {};
    const unvisited = new Set(this.vertices);

    for (const vertex of this.vertices) {
      distances[vertex] = Infinity;
      previous[vertex] = null;
    }

    distances[start] = 0;

    while (unvisited.size > 0) {
      const current = Array.from(unvisited).reduce((minNode, node) =>
        distances[node] < distances[minNode] ? node : minNode
      );

      unvisited.delete(current);

      for (const edge of this.edges.filter(e => e.from === current)) {
        const alt = distances[current] + edge.weight;
        if (alt < distances[edge.to]) {
          distances[edge.to] = alt;
          previous[edge.to] = current;
        }
      }
    }

    return { distances, previous };
  }

  getPath(previous: { [key: string]: string | null }, end: string): string[] {
    const path: string[] = [];
    let current: string | null = end;
    while (current) {
      path.unshift(current);
      current = previous[current];
    }
    return path;
  }

  calculateShortestPath() {
    const { distances, previous } = this.dijkstra(this.from);
    const path = this.getPath(previous, this.to);
    this.drawGraph(path);
    alert(`Ruta más corta: ${path.join(' → ')}\nDistancia total: ${distances[this.to]}`);
  }

  drawGraph(highlightPath: string[] = []) {
    const nodes = this.vertices.map(v => ({ id: v, label: v }));
    const edges = this.edges.map(e => ({
      from: e.from,
      to: e.to,
      label: `${e.weight}`,
      color: highlightPath.includes(e.from) && highlightPath.includes(e.to) &&
             highlightPath.indexOf(e.to) - highlightPath.indexOf(e.from) === 1 ? 'red' : undefined
    }));

    const container = document.getElementById('graph')!;
    const data = { nodes, edges };
    const options = {
      edges: { arrows: 'to' },
      physics: false
    };
    new Network(container, data, options);
  }
}
