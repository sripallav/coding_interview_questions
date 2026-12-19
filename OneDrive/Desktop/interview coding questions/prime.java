public class prime {
    public static void main(String [] args){

        int num = 5;
        int count=0;

        for(int i=1;i<=num;i++){
            if(num%i==0){
                count++;
            }

        }

        if(count==2){
            System.out.print("prime");
        }
        else{
            System.out.print("not a prime number");
        }
    }
    
}
