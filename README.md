# 🚀 Jenkins + Docker + Kubernetes CI/CD Pipeline

This project demonstrates how to build, push, and deploy an application using **Jenkins**, **Docker**, and **Kubernetes**.

---
## manual step 
- manually build docker file, push it to dockerHub and deploy to kubernetes
## automates with jenkins
- Pipeline add docker hub login to cred and kubernetes id
---

## 📌 Prerequisites
- [Docker](https://docs.docker.com/get-docker/) installed  
- [Kubernetes cluster](https://kubernetes.io/docs/setup/) (Minikube, kind, EKS, GKE, AKS, etc.)  
- [kubectl](https://kubernetes.io/docs/tasks/tools/) configured to access the cluster  
- [Jenkins](https://www.jenkins.io/download/) with the following plugins:
  - *Pipeline*  
  - *Docker Pipeline*  
  - *Kubernetes CLI*  
  - *Git*  

---

## ⚙️ Setup Steps

### 1. Clone Repo
```bash
git clone https://github.com/lasmor2/jenkins-docker.git
cd jenkins-docker
