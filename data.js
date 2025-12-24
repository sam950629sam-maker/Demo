// data.js
const DataStore = {
  packages: [],
  tracking: []
};

function genTracking() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

// 建立包裹
function addPackage(data) {
  const pkg = {
    trackingNumber: genTracking(),
    customerId: data.customerId,
    serviceType: data.serviceType,
    weight: data.weight,
    distance: data.distance,
    description: data.description,
    status: "Shipment Created"
  };
  DataStore.packages.push(pkg);
  return pkg;
}

// 追蹤事件
function addTrackingEvent(event) {
  DataStore.tracking.push({
    ...event,
    time: new Date().toLocaleString()
  });

  const p = DataStore.packages.find(
    p => p.trackingNumber === event.trackingNumber
  );
  if (p) p.status = event.status;
}

function getTracking(trackingNumber) {
  return DataStore.tracking.filter(
    e => e.trackingNumber === trackingNumber
  );
}
