# express

// part 1::

// 1.) Event loop : decides when callbacks can be executed, while the Main Thread actually executes them 

// 2.)  Libuv : libuv is a cross-platform C library used by Nodejs.
    // its role : helps Node.js manage these asynchronous operations.

// 3.) Handle Asynchronous Operations : Node.js uses the Event Loop and Libuv to handle asynchronous operations.
//  When an operation finishes, its callback is executed.

// 4.) Call Stack: Executes JavaScript functions.
//     Event Queue: Stores callbacks waiting to be executed.
//     Event Loop: Checks if the Call Stack is empty and moves callbacks from the queues to the Call Stack.

// 5.)  Thread Pool : a group of background threads provided by libuv.
// It executes certain operations that would otherwise require blocking work.
// set size : UV_THREADPOOL_SIZE environment variable.

// 6.)Blocking: Stops the execution of other code until the operation finishes.
//    Non-Blocking: Allows Node.js to continue executing other code while waiting for an operation to finish
