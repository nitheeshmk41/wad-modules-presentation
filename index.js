const os = require('os');

if(os.platform() === 'win32') {
    console.log('Running on Windows');
}
else if(os.platform() === 'darwin') {
    console.log('Running on macOS');
}
else {
    console.log('Running on Linux/Unix');
}