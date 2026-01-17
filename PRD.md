# Product Requirements Document: streamer

## 1. Executive Summary
`streamer` is a lightweight, high-performance npm package written in TypeScript. Its primary goal is to democratize the power of streams by removing the boilerplate associated with Node.js `stream` events and pipe management.

## 2. Core Philosophy
* **Simplicity:** Two primary methods (`read`, `write`) cover 90% of use cases.
* **Safety:** Automatic error handling and cleanup.
* **Flexibility:** Polymorphic inputs (URLs, file paths, streams).

## 3. API Specification
### read(source, options)
Reads data from a source. Defaults to an Async Iterator (low memory). Can buffer if requested.
### write(destination, data, options)
Writes data to a destination. Handles backpressure (drain events) automatically.
